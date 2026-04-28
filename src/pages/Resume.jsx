const RESUME_PATH = "/Sophia Ygarza 2026 Resume.pdf";

function Resume() {
  return (
    <div className="screen" style={{ justifyContent: "flex-start", alignItems: "center" }}>
      <div className="resume-wrapper">
        <a
          className="resume-download"
          href={RESUME_PATH}
          download="Sophia Ygarza 2026 Resume.pdf"
        >
          ⬇ Download
        </a>

        <iframe
          className="resume-iframe"
          src={RESUME_PATH}
          title="Sophia Ygarza Resume"
        />
      </div>
    </div>
  );
}

export default Resume;
