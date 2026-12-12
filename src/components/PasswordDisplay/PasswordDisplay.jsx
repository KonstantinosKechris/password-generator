import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import "./PasswordDisplay.scss";
import { useState } from "react";

function PasswordDisplay({ password, copied, handleCopy }) {
  const [isHidden, setIsHidden] = useState(true);

  return (
    <div className="password-section">
      <p className="password-value">
        {password != "" ? (isHidden ? "*********" : password) : ""}
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          color: "#a4ffaf",
        }}
      >
        {copied && <p className="copied-value">COPIED</p>}
        <ContentCopyIcon
          className="copy-icon"
          onClick={handleCopy}
          sx={{ cursor: "pointer" }}
        />
        {isHidden ? (
          <VisibilityOffOutlinedIcon
            className="visibility-icon"
            onClick={() => setIsHidden(!isHidden)}
            sx={{ cursor: "pointer" }}
          />
        ) : (
          <VisibilityOutlinedIcon
            className="visibility-icon"
            onClick={() => setIsHidden(!isHidden)}
            sx={{ cursor: "pointer" }}
          />
        )}
      </div>
    </div>
  );
}

export default PasswordDisplay;
