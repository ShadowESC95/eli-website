import type { Metadata } from "next";

import { Footer, Nav } from "../components/chrome";
import Downloads, { type Product } from "./Downloads";
import data from "./releases.json";

export const metadata: Metadata = {
  title: "Download ELI — Windows, macOS, Linux",
  description:
    "Download ELI v3, ELI v2 and the ELI add-ons (Legal, VR, Creation Station) for Windows, macOS and Linux. Everything runs on your own computer.",
};

export default function DownloadPage() {
  return (
    <main className="relative z-0">
      <Nav home={false} />
      <Downloads products={data.products as Product[]} generated={data.generated} />
      <Footer />
    </main>
  );
}
