import SunWall, { CastWords } from "../sunwall/SunWall";
import { ArrowOut } from "../Icons";
import { contactData, footerData } from "../../lib/data";

export default function Contact() {
  return (
    <SunWall id="contact" tone="dusk" mode="pass" labelledBy="contact-title" className="flex flex-col min-h-[78svh] md:min-h-[min(100svh,980px)]">
      <div className="wrap flex-1 flex flex-col justify-end pt-[clamp(120px,16vw,220px)] pb-[clamp(36px,6vh,72px)]">
        <h2 id="contact-title" data-cast className="display m-0 text-[clamp(3rem,9.4vw,9.6rem)]">
          <CastWords text={contactData.heading} />
        </h2>
      </div>
      <div data-plinth className="plinth-face">
        <div className="wrap pt-[clamp(36px,5vh,56px)] pb-[clamp(40px,6vh,72px)] grid gap-y-8 gap-x-10 md:grid-cols-12 items-end">
          <div className="md:col-span-5 md:order-2 md:col-start-7 md:col-end-13">
            <p className="lede m-0">{contactData.body}</p>
            <p className="mt-3 mb-0 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-semibold">{contactData.note}</p>
          </div>
          <div className="md:col-span-5 md:order-1 md:col-start-1 flex flex-col items-start gap-4">
            <a href={contactData.formUrl} target="_blank" rel="noopener noreferrer" className="btn-sun" data-cast-box>
              {contactData.formLabel} <ArrowOut />
            </a>
            <a href={`mailto:${footerData.email}`} className="link inline-block py-2 font-[family-name:var(--font-display)] [font-stretch:112.5%] font-medium">
              or email {footerData.email}
            </a>
          </div>
        </div>
      </div>
    </SunWall>
  );
}
