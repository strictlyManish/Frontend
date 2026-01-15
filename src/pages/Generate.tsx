import { useState } from "react";
import { useParams } from "react-router-dom";
import SoftBackdrop from "../components/SoftBackdrop";

function Generate() {

  const { id } = useParams();
  const [title, settitle] = useState("");
  const [addtionalDetails, setAddtionalDetails] = useState("");
  const [thumnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <>
      <SoftBackdrop />
      <div className="pt-24 min-h-screen">
        <main className="max-w-6xl mx-auto px-4 sm:px-4 lg:-px-8 py-8 pb-28 lg:pb-8">
          <div className="grid lg:grid-cols-[400px_1fr] gap-8" >
            {/* {LEFT PANEL} */}
            <div className={`space-y-6 ${id && 'pointer-events-none'}`}>
              <div className="R">

              </div>
            </div>
            {/* {RIGHT PANEL} */}
            <div></div>
          </div>
        </main>
      </div>
    </>
  )
}

export default Generate