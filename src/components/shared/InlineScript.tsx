"use client";

// React warns in development when a component renders a <script> tag, because
// scripts added by React in the browser never run. On the very first page load
// the browser still runs this one while it parses the HTML, so the type is only
// set to text/plain on the client side to keep the warning away.
const InlineScript = ({ html }: { html: string }) => {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default InlineScript;
