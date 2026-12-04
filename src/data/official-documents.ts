import { readdirSync } from "node:fs";
import path from "node:path";

const imageDirectory = path.join(
  process.cwd(),
  "public",
  "documents",
  "images",
);
const pdfDirectory = path.join(
  process.cwd(),
  "public",
  "documents",
  "documents",
);

const documentAlts: Record<string, string> = {
  "abu-dhabi-economic-license-pest-control":
    "Abu Dhabi economic licence for the Abu Dhabi branch of Accurate Pest Control Services LLC",
  "abu-dhabi-personnel-conformity-certificate":
    "This conformity certificate is for the pest control supervisor of Accurate Pest Control Services LLC",
  "ajman-license-partners-register-appendix":
    "Ajman partners register appendix for license 127131 of Accurate Pest Control Services LLC branch",
  "apex-sprayer-machine-testing-certificate":
    "This Apex certificate tests a pest control sprayer machine of Accurate Pest Control Services LLC",
  "bpca-observer-certificate-pest-control":
    "BPCA certificate confirming Accurate Pest Control Services LLC as an observer member for 2025",
  "diptron-cockroach-gel-registration-uae":
    "This certificate registers Diptron Cockroach Gel used by Accurate Pest Control Services LLC",
  "dk-10-2-pesticide-registration-uae":
    "This certificate registers the DK 10.2 pesticide of Accurate Pest Control Services LLC in the UAE",
  "dubai-chamber-membership-certificate-pest-control":
    "Dubai Chamber membership certificate of Accurate Pest Control Services LLC, member since 2023",
  "dubai-commercial-license-pest-control":
    "Dubai commercial license number 1229320 of Accurate Pest Control Services LLC issued in Dubai",
  "dubai-municipality-checked-rating-a":
    "Dubai Municipality gave Accurate Pest Control Services LLC an A rating in its Checked evaluation",
  "dubai-municipality-grade-a-certificate":
    "Dubai Municipality evaluation showing grade A for Accurate Pest Control Services LLC",
  "dubai-municipality-health-evaluation-a":
    "Accurate Pest Control Services LLC received grade A from Dubai Municipality public health services",
  "fujairah-commercial-license-pest-control":
    "Fujairah commercial license issued to Accurate Pest Control Services LLC for its Fujairah branch",
  "fujairah-environment-authority-license":
    "Fujairah Environment Authority environmental license of Accurate Pest Control Services LLC",
  "iso-9001-2015-certificate-pest-control-dubai":
    "URS ISO 9001:2015 certificate of registration awarded to Accurate Pest Control Services LLC in Dubai",
  "ministry-climate-change-letter-sharjah-license":
    "Ministry of Climate Change letter for Accurate Pest Control Services LLC Sharjah license",
  "moccae-engineer-license-shahzada-hasnain":
    "This engineer license belongs to Shahzada Hasnain Khalid of Accurate Pest Control Services LLC",
  "npma-membership-certificate-pest-control":
    "NPMA certificate of membership presented to Accurate Pest Control Services LLC for 2024 to 2025",
  "rak-insurance-public-liability-certificate":
    "This RAK Insurance certificate covers public liability for Accurate Pest Control Services LLC",
  "ras-al-khaimah-professional-license-pest-control":
    "Ras Al Khaimah professional license 63100 of Accurate Pest Control Services LLC RAK branch",
  "roedofin-block-rodenticide-registration-uae":
    "This certificate registers Roedofin Block rodenticide for Accurate Pest Control Services LLC",
  "sharjah-municipality-pest-control-permit":
    "This is the Sharjah Municipality pest control permit issued to Accurate Pest Control Services LLC",
  "sharjah-trading-license-pest-control":
    "Sharjah trading license number 913780 of Accurate Pest Control Services LLC Sharjah branch",
  "umm-al-quwain-pest-control-permit":
    "This is the Umm Al Quwain Municipality pest control permit of Accurate Pest Control Services LLC",
  "umm-al-quwain-professional-license-pest-control":
    "Umm Al Quwain professional license held by Accurate Pest Control Services LLC",
};

export type OfficialDocument = {
  image: string;
  pdf?: string;
  title: string;
  alt: string;
  imageUrl: string;
  pdfUrl?: string;
};

export function documentAssetUrl(file: string, type: "images" | "documents") {
  return `/documents/${type}/${encodeURIComponent(file)}`;
}

export function getOfficialDocuments(): OfficialDocument[] {
  const imageFiles = readdirSync(imageDirectory).filter((file) =>
    /\.(?:svg|png|jpe?g|webp)$/i.test(file),
  );
  const pdfFiles = readdirSync(pdfDirectory).filter((file) =>
    /\.pdf$/i.test(file),
  );
  const pdfByName = new Map(
    pdfFiles.map((file) => [path.parse(file).name.toLowerCase(), file]),
  );

  return imageFiles
    .map((image) => {
      const name = path.parse(image).name;
      const pdf = pdfByName.get(name.toLowerCase());
      const alt =
        documentAlts[name] ??
        `${name.replace(/[_-]+/g, " ")} of Accurate Pest Control Services LLC`;

      return {
        image,
        pdf,
        title: alt,
        alt,
        imageUrl: documentAssetUrl(image, "images"),
        pdfUrl: pdf ? documentAssetUrl(pdf, "documents") : undefined,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}
