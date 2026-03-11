import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function PhoneSelector({ value, onChange, placeholder }) {
  return (
    <div
      className="log-phn-sec"
      style={{ position: "relative", display: "flex", alignItems: "center" }}
    >
      <PhoneInput
        country={"sa"}
        value={value}
        onChange={onChange}
        containerStyle={{
          width: "109px",
          borderRadius: "8px",
          border: "1px solid #f1f1f3",
          height: "auto",
          backgroundColor: "#FCFCFD",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          flexShrink: 0,
        }}
        buttonStyle={{
          border: "none",
          background: "transparent",
          borderRadius: "8px",
        }}
        inputStyle={{
          width: "100%",
          height: "50px",
          borderRadius: "8px",
          border: "none",
          backgroundColor: "#FCFCFD",
          fontSize: "0.875rem",
          paddingLeft: "48px",
        }}
        inputProps={{
          placeholder: placeholder || "",
        }}
      />
    </div>
  );
}
