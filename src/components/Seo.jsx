// import { Helmet } from "react-helmet-async";

// const Seo = ({
//   title,
//   description = "Trusted chit fund company offering secure savings plans, transparent auctions, and flexible financial support for families and businesses.",
//   keywords = "selvavalam chit funds, chit fund plans, monthly savings, transparent auctions, trusted savings",
//   type = "website",
//   canonicalUrl,
// }) => {
//   const siteName = "Selvavalam Chit Funds";
//   const pageTitle = title ? `${title} | ${siteName}` : siteName;
//   const resolvedCanonicalUrl =
//     canonicalUrl ||
//     (typeof window !== "undefined"
//       ? `${window.location.origin}${window.location.pathname}`
//       : undefined);

//   return (
//     <Helmet prioritizeSeoTags>
//       <title>{pageTitle}</title>
//       <meta name="description" content={description} />
//       <meta name="keywords" content={keywords} />
//       <meta name="robots" content="index,follow" />
//       <meta property="og:title" content={pageTitle} />
//       <meta property="og:description" content={description} />
//       <meta property="og:type" content={type} />
//       <meta property="og:site_name" content={siteName} />
//       <meta name="twitter:card" content="summary_large_image" />
//       <meta name="twitter:title" content={pageTitle} />
//       <meta name="twitter:description" content={description} />
//       {resolvedCanonicalUrl ? <link rel="canonical" href={resolvedCanonicalUrl} /> : null}
//     </Helmet>
//   );
// };

// export default Seo;
