import { useState } from "react";
import "./QrCode.css";

//const [state, setstate] = usestate("");

export default function QrCode() {
  //const [img, setImage] = useState("/images/qr.png");
  const [img, setImage] = useState("");
  const [loading, setloading] = useState(false);
  //if the images are inside public folder dont give ./images/qr.png..without dot itself ok
  //console.log(arr); produce 2 print bcoz of <scriptmode> in main.jsx
  const [qrData, setQrData] = useState("https://viji.com");
  //when we clcik gen qr usually it will take some time to gen so changin to async function
  const [qrSize, setQrSize] = useState("150");
  async function generateQR() {
    setloading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize} X${qrSize}&data=${encodeURIComponent(qrData)}`; //encodeuri if we give input liek https:// instead of "vjii" this part wii remove all the characters

      //"https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=viji%22";
      //for dynamic url input we need can use useState

      setImage(url);
    } catch (error) {
    } finally {
      setloading(false);
    }
    //setImage("/images/qr.png"); no eed as we change this to setimage(url)
  }
  function downloadQR() {
    fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => {
        console.error("Error in downloading", error);
      });
    //check why we use blob in blob word document file
  }
  //   function generateQR() {
  //     alert("Hi");
  //   }
  //   // passing arguments to the function
  //   function downloadQR(name) {
  //     alert("welcome  " + name);
  //   }

  return (
    //   "( "open bracket should not start here
    <div className="Container">
      <h3>QR CODE GENERATOR</h3>
      {loading && <p>Please wait</p>}

      {/* Example for mouse enter event <img
        src="./images/1.png"
        height="150px"
        width="150px"
        onMouseEnter={() => downloadQR("Viji")}
      ></img> */}
      {img && <img src={img} height={qrSize} width={qrSize}></img>}
      {/* height="150px" width="150px" */}
      <div>
        <label htmlFor="datainput" className="input-label">
          Enter Data For QR Code
        </label>
        <input
          type="text"
          id="datainput"
          placeholder="Enter link to generate QR Code"
          value={qrData}
          onChange={(e) => {
            setQrData(e.target.value);
          }}
        />

        <label htmlFor="sizeinput" className="size-label">
          Enter the size(e.g 150*150)
        </label>
        <input
          type="text"
          id="sizeinput"
          placeholder="Enter the size of QR Code"
          value={qrSize}
          onChange={(e) => setQrSize(e.target.value)}
        />
      </div>
      <div>
        <button className="genqr" onClick={generateQR} disabled={loading}>
          {/* it will disable the button when loading ture */}
          Generate QR Code
          {/* onClick={() => alert("Hi")} */}
        </button>
        <button className="downloadqr" onClick={downloadQR}>
          Download QR Code
        </button>
        {/* Example for with arguments onClick={() => downloadQR("viji")} */}
      </div>

      <p className="footer">Designed By Viji</p>
    </div>
  );
}

// -------------------Examples-------------------
// | Situation      | Correct Way                          |
// | -------------- | ------------------------------------ |
// | No arguments   | `onClick={generateQR}`               |
// | With arguments | `onClick={() => downloadQR("viji")}` to avoid immediate render |
