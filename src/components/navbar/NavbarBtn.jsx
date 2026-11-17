import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-scroll";
import { LuArrowDownRight, LuDownload, LuEye, LuX } from "react-icons/lu";

const NavbarBtn = () => {
  return (
    <Link
      spy
      smooth
      duration={500}
      offset={-80}
      to="contact"
      className="cursor-pointer inline-flex items-center gap-1 px-5 py-2 rounded-full text-sm font-semibold glass text-cyan transition-all duration-300 hover:!bg-orange hover:!text-[#ffffff] hover:shadow-cyanShadow"
    >
      Hire Me
      <LuArrowDownRight className="text-lg" />
    </Link>
  );
};

const CV_URL = "/Kaucher-Resume.pdf";

export const CvBtn = ({ className = "" }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <div className={`inline-flex items-center gap-1.5 ${className}`}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border border-cyan/40 text-cyan transition-all duration-300 hover:bg-cyan/10"
        >
          <LuEye className="text-base" />
          View CV
        </button>
        <a
          href={CV_URL}
          download="SM-Kaucher-Ahmed-CV.pdf"
          aria-label="Download CV"
          title="Download CV"
          className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-cyan/40 text-cyan transition-all duration-300 hover:bg-cyan/10"
        >
          <LuDownload className="text-base" />
        </a>
      </div>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 md:p-6"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="CV preview"
          >
            <div
              className="flex h-full max-h-[92vh] w-full max-w-[900px] flex-col overflow-hidden rounded-2xl glass-strong"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                <h3 className="text-base font-bold text-white">SM Kaucher Ahmed, CV</h3>
                <div className="flex items-center gap-2">
                  <a
                    href={CV_URL}
                    download="SM-Kaucher-Ahmed-CV.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full bg-orange px-4 py-1.5 text-sm font-semibold text-[#ffffff] hover:bg-lightOrange"
                  >
                    <LuDownload /> Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10"
                  >
                    <LuX />
                  </button>
                </div>
              </div>
              <iframe
                title="CV preview"
                src={`${CV_URL}#toolbar=0&navpanes=0&view=FitH`}
                className="h-full w-full flex-1 bg-white"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default NavbarBtn;
