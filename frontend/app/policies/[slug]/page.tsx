import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../site-ui";

const policies = {
  shipping: { title: "Shipping policy", intro: "Every artwork is carefully protected before it begins its journey.", items: ["Shipping is quoted separately after an order request, based on artwork size, weight, destination and packaging requirements.", "Orders are securely packed. Tracking details are added to your account after dispatch.", "International customers see the artwork total in INR at base price plus 60%; shipping and any destination charges are confirmed before payment."] },
  returns: { title: "Returns & refunds", intro: "Because every piece is made with care, returns are limited to circumstances where something is not right.", items: ["Original artworks are not returnable except when an item arrives damaged or is incorrect.", "Limited-edition prints can be replaced when damaged during delivery.", "Custom artworks and murals are non-refundable after approval. Please review all details before confirming."] },
  privacy: { title: "Privacy policy", intro: "Your personal information is used only to help Narissa manage your request, order and delivery.", items: ["Your contact information, address and order details are stored securely after the backend is connected.", "Narissa does not sell customer data or use it for unrelated marketing.", "You may contact Narissa to request help with your customer information."] },
  terms: { title: "Terms of service", intro: "A simple agreement around thoughtful, handmade art.", items: ["Artwork colours can vary slightly between screens and the original handmade piece.", "Availability is confirmed only by the artist; adding an original to the cart does not reserve it.", "All policies and page copy are managed by the artist from the admin console."] },
  custom: { title: "Custom art & mural policy", intro: "A shared process gives custom work its best chance to become something special.", items: ["Final quote, scope, size, medium, timing and payment are confirmed before work begins.", "Custom artworks and murals are non-refundable after approval.", "Mural estimates may change if wall preparation, repairs, access, materials, travel or special equipment are needed."] },
};

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const policy = policies[slug as keyof typeof policies];
  if (!policy) notFound();
  return <main><SiteHeader /><section className="shell policy-page"><div className="inner-hero compact-hero reveal is-visible"><p className="eyebrow">Narissa policies</p><h1>{policy.title}</h1><p>{policy.intro}</p></div><article className="policy-copy">{policy.items.map((item, index) => <section key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></section>)}<p className="policy-update">This copy is a launch-ready frontend draft. P. Ravali can edit every policy from the final admin console.</p></article></section><SiteFooter /></main>;
}
