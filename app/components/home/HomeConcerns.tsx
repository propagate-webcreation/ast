import Image from "next/image";
import { MOBILE_VIEWPORT_MAX_WIDTH } from "../shared/constants";

const CONCERNS_IMAGE = "/img/concerns-2026-11-05.jpg";

export default function HomeConcerns() {
  return (
    <section id="concerns" aria-label="こんなお悩み" className="w-full bg-white">
      <div className="w-full mx-auto">
        <Image
          src={CONCERNS_IMAGE}
          alt="こんなお悩み、ありませんか？中国出張や駐在、工場・製造現場での技術的な会話、商談での伝達、スクールで到達できなかったレベル、通訳なしでは話せないなどのお悩み"
          width={576}
          height={1024}
          className="w-full h-auto"
          sizes={`(max-width: ${MOBILE_VIEWPORT_MAX_WIDTH}px) 100vw, ${MOBILE_VIEWPORT_MAX_WIDTH}px`}
        />
      </div>
    </section>
  );
}
