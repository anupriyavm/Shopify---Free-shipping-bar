import { useEffect, useState } from "react";
import { useFetcher, useLoaderData } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";

const fonts = [
  "Lato",
  "Roboto",
  "Josefin Sans",
  "Lobster",
  "Open Sans",
  "Poiret One",
  "Dancing Script",
  "Bangers",
  "Playfair Display",
  "Chewy",
  "Quicksand",
  "Great Vibes",
  "Righteous",
  "Crafty Girls",
  "Mystery Quest",
  "Montserrat",
  "Oswald",
  "Unica One",
  "Mulish",
  "Raleway",
  "Carter One",
  "Varela Round",
  "Julius Sans One",
];

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);

  const response = await admin.graphql(`
    query {
      shop {
        metafield(
          namespace: "custom"
          key: "free_shipping_settings_v2"
        ) {
          value
        }
      }
    }
  `);

  const json = await response.json();

  return {
    settings: json.data.shop.metafield
      ? JSON.parse(json.data.shop.metafield.value)
      : null,
  };
};

export const action = async ({ request }) => {
  const incomingData = await request.json();
  const { admin } = await authenticate.admin(request);

  // 1️⃣ Get existing metafield
  const existingResponse = await admin.graphql(`
    query {
      shop {
        metafield(namespace: "custom", key: "free_shipping_settings_v2") {
          value
        }
        id
      }
    }
  `);

  const existingJson = await existingResponse.json();
  const shopId = existingJson.data.shop.id;

  const existingSettings = existingJson.data.shop.metafield
    ? JSON.parse(existingJson.data.shop.metafield.value)
    : {};

  const mergedSettings = {
    ...existingSettings,
    ...incomingData,
  };

  await admin.graphql(
    `
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields { id }
        userErrors { message }
      }
    }
    `,
    {
      variables: {
        metafields: [
          {
            ownerId: shopId,
            namespace: "custom",
            key: "free_shipping_settings_v2",
            type: "json",
            value: JSON.stringify(mergedSettings),
          },
        ],
      },
    },
  );

  return null;
};

export default function Index() {
  const shopify = useAppBridge();
  const fetcher = useFetcher();

  const handleSubmit = () => {
    console.log(settings);

    fetcher.submit(settings, {
      method: "post",
      encType: "application/json",
    });

    shopify.toast.show("Successfully submitted");
  };
  const handleToggleActivate = () => {
    const newState = !activated;
    setActivated(newState);

    fetcher.submit(
      { activated: newState },
      {
        method: "post",
        encType: "application/json",
      },
    );

    shopify.toast.show(newState ? "Bar activated" : "Bar deactivated");
  };

  const [value, setValue] = useState(0);
  const [fontName, setFontName] = useState("");
  const [fSize, setFSize] = useState(0);
  const [fontColor, setFontColor] = useState("");
  const [bgColor, setBgColor] = useState("");
  const [spColor, setSpColor] = useState("");
  const [initMsg, setInitMsg] = useState("");
  const [progMsg, setProgMsg] = useState("");
  const [GoalMsg, setGoalMsg] = useState(
    "Congratulations, You got free Shipping!",
  );
  const [eInitMsg, seteInitMsg] = useState("");
  const [eProgMsg, seteProgMsg] = useState("");
  const [activated, setActivated] = useState(false);
  const [title, setTitle] = useState("");
  const settings = {
    initMsg,
    eInitMsg,
    progMsg,
    eProgMsg,
    GoalMsg,
    value,
    fontName,
    bgColor,
    fSize,
    fontColor,
    spColor,
    activated,
    title,
  };
  const loaderData = useLoaderData();
  const savedSettings = loaderData?.settings;

  useEffect(() => {
    if (!savedSettings) return;

    setInitMsg(savedSettings.initMsg || "");
    seteInitMsg(savedSettings.eInitMsg || "");
    setProgMsg(savedSettings.progMsg || "");
    seteProgMsg(savedSettings.eProgMsg || "");
    setGoalMsg(
      savedSettings.GoalMsg || "Congratulations, You got free Shipping!",
    );
    setActivated(savedSettings.activated ?? false);
    setTitle(savedSettings.title || "");
    setValue(savedSettings.value || 0);
    setFontName(savedSettings.fontName || "");
    setBgColor(savedSettings.bgColor || "");
    setFSize(savedSettings.fSize || 0);
    setFontColor(savedSettings.fontColor || "");
    setSpColor(savedSettings.spColor || "");
  }, [savedSettings]);

  return (
    <s-page>
      <s-section>
        <s-stack
          direction="inline"
          justifyContent="space-between"
          alignItems="center"
        >
          <s-heading>My bar</s-heading>
          <button
            onClick={handleToggleActivate}
            style={{
              backgroundColor: activated ? "#9e9e9e" : "#2e7d5b",
              color: "#ffffff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "6px",
              fontSize: "14px",
              cursor: "pointer",
            }}
          >
            {activated ? "Deactivate" : "Activate"}
          </button>
        </s-stack>
      </s-section>
      <s-section heading="Context Configuration">
        <s-stack justifyContent="space-between" padding="base" gap="base">
          <div>
            Title
            <s-text-field
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              details="For your own internal reference - only you can see it"
            ></s-text-field>
          </div>
          <s-box inlineSize="250px">
            <s-number-field
              label="Free Shipping Goal"
              min="50"
              value={value}
              onChange={(event) => setValue(Number(event.target.value))}
            />
          </s-box>
          <s-box
            padding="base"
            border="base"
            borderRadius="base"
            background="subdued"
          >
            <s-stack
              direction="inline"
              alignItems="center"
              gap="base"
              padding="base"
            >
              <s-box inlineSize="200px">
                <s-text>Initial Message</s-text>
              </s-box>

              <s-box inlineSize="340px">
                <s-text-field
                  value={initMsg}
                  details="Display when cart item is empty"
                  onChange={(event) => setInitMsg(event.target.value)}
                ></s-text-field>
              </s-box>
              <s-text> $ {value}</s-text>
              <s-box inlineSize="190px">
                <s-text-field
                  value={eInitMsg}
                  onChange={(event) => seteInitMsg(event.target.value)}
                ></s-text-field>
              </s-box>
            </s-stack>
            <s-divider />

            <s-stack
              direction="inline"
              alignItems="center"
              gap="base"
              padding="base"
            >
              <s-box inlineSize="200px">
                <s-text>Progress Message</s-text>
              </s-box>
              <s-box inlineSize="340px">
                <s-text-field
                  value={progMsg}
                  details="Display when cart value is less than goal"
                  onChange={(event) => setProgMsg(event.target.value)}
                ></s-text-field>
              </s-box>
              <s-text>$ {value - 1}</s-text>
              <s-box inlineSize="190px">
                <s-text-field
                  value={eProgMsg}
                  onChange={(event) => seteProgMsg(event.target.value)}
                ></s-text-field>
              </s-box>
            </s-stack>
            <s-divider />
            <s-stack
              direction="inline"
              alignItems="center"
              gap="base"
              padding="base"
            >
              <s-box inlineSize="200px">
                <s-text>Goal Achieved Message</s-text>
              </s-box>

              <s-box inlineSize="610px">
                <s-text-field
                  value={
                    GoalMsg !== ""
                      ? GoalMsg
                      : "Congratulations, You got free Shipping!"
                  }
                  details="Display when cart value is greater than goal"
                  onChange={(event) => setGoalMsg(event.target.value)}
                ></s-text-field>
              </s-box>
            </s-stack>
          </s-box>
        </s-stack>
      </s-section>
      <s-section heading="Style Configuration">
        <s-stack
          direction="inline"
          justifyContent="space-between"
          alignItems="center"
        >
          <s-box inlineSize="250px" border="base" padding="base">
            <s-color-field
              label="Background Color"
              value={bgColor}
              onChange={(event) => setBgColor(event.target.value)}
            />
          </s-box>
          <s-box inlineSize="250px" border="base" padding="base">
            <s-color-field
              label="Text Color"
              value={fontColor}
              onChange={(event) => setFontColor(event.target.value)}
            />
          </s-box>
          <s-box inlineSize="250px" border="base" padding="base">
            <s-color-field
              label="Special Text Color"
              value={spColor}
              onChange={(event) => setSpColor(event.target.value)}
            />
          </s-box>
        </s-stack>
      </s-section>

      <s-section heading="Font Family">
        {fonts.map((font) => (
          <button
            key={font}
            onClick={() => setFontName(font)}
            style={{
              fontFamily: `'${font}', sans-serif`,
              padding: "8px 14px",
              margin: "6px",
              background: fontName === font ? "#60b1f9" : "#ffffffc1",
            }}
          >
            {font}
          </button>
        ))}
      </s-section>

      <s-section heading="Font Size">
        <s-box inlineSize="300px">
          <s-number-field
            value={fSize}
            min="12"
            onChange={(event) => setFSize(Number(event.target.value))}
          />
        </s-box>
      </s-section>

      <s-section heading="Preview Block">
        <s-box border="base" gap="base" padding="base">
          Initial Meassage
          <div
            style={{
              backgroundColor: bgColor,
              padding: "12px",
              border: "2px solid #000",
              margin: "0 auto",
            }}
          >
            <center>
              <span
                style={{
                  fontFamily: fontName,
                  color: fontColor,
                  fontSize: fSize,
                }}
              >
                {initMsg}
                <span
                  style={{
                    fontFamily: fontName,
                    color: spColor,
                    fontSize: fSize,
                  }}
                >
                  {" $"}
                  {value}
                </span>{" "}
                {eInitMsg}
              </span>
            </center>
          </div>
        </s-box>
        <s-box border="base" gap="base" padding="base">
          In Progress Meassage
          <div
            style={{
              backgroundColor: bgColor,
              padding: "12px",
              border: "2px solid #000",

              margin: "0 auto",
            }}
          >
            <center>
              {" "}
              <span
                style={{
                  fontFamily: fontName,
                  color: fontColor,
                  fontSize: fSize,
                }}
              >
                {progMsg}
                <span
                  style={{
                    fontFamily: fontName,
                    color: spColor,
                    fontSize: fSize,
                  }}
                >
                  {" $"}
                  {value - 1}
                </span>{" "}
                {eProgMsg}
              </span>
            </center>
          </div>
        </s-box>
        <s-box border="base" gap="base" padding="base">
          Success Meassage
          <div
            style={{
              backgroundColor: bgColor,
              padding: "12px",
              border: "2px solid #000",
              margin: "0 auto",
            }}
          >
            <center>
              <span
                style={{
                  fontFamily: fontName,
                  color: fontColor,
                  fontSize: fSize,
                }}
              >
                {GoalMsg}
              </span>
            </center>
          </div>
        </s-box>

        <button onClick={handleSubmit}> Submit</button>
      </s-section>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
