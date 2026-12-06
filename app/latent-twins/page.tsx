import type { Metadata } from "next";
import LatentTwinsProposal from "./LatentTwinsProposal";

export const metadata: Metadata = {
  title: "Latent Twins | A research initiative",
  description:
    "A proposed research page for the Latent Twins initiative: ideas, papers, people, and connections across scientific computing."
};

export default function LatentTwinsPage() {
  return <LatentTwinsProposal />;
}
