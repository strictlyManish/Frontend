import { useState } from "react";
import { useParams } from "react-router-dom";
import SoftBackdrop from "../components/SoftBackdrop";

function Generate() {

    const {id} = useParams();
    const [title ,  settitle] = useState("");
    const [addtionalDetails,setAddtionalDetails] = useState("");
    const [thumnail,setThumbnail] = useState(null);
    const [loading,setLoading] = useState(false);

  return (
    <>
     <SoftBackdrop/>  
        <div className="pt-24 min-h-screen">

        </div>
    </>
  )
}

export default Generate