import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

export default function App() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="preconnect" href="https://cdn.shopify.com/" />
        <link
          rel="stylesheet"
          href="https://cdn.shopify.com/static/fonts/inter/v4/styles.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Lato&family=Roboto&family=Josefin+Sans&family=Lobster&family=Open+Sans&family=Poiret+One&family=Dancing+Script&family=Bangers&family=Playfair+Display&family=Chewy&family=Quicksand&family=Great+Vibes&family=Righteous&family=Crafty+Girls&family=Mystery+Quest&family=Montserrat&family=Oswald&family=Unica+One&family=Mulish&family=Raleway&family=Carter+One&family=Varela+Round&family=Julius+Sans+One&display=swap"
        />
        <Meta />
        <Links />
      </head>
      <body>
        <Outlet />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
