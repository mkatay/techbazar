import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export const ProductImages = ({ images }) => {

  const [open, setOpen] = useState(false);

const slides = images.length > 0  ? images.map((image) => ({ src: image.url })) : [{ src: "/noImage.jpg" }];

  return (
    <div className="max-w-3xl">
      <img src={slides[0].src} alt="Termék képe"  className="w-full h-full object-contain cursor-pointer p-2"
            onClick={() => setOpen(true)}      />
      <Lightbox  open={open} close={() => setOpen(false)}  slides={slides} 
           styles={{
            container: {
                backgroundColor: "rgba(0, 0, 0, 0.75)",
                width: "80vw",
                height: "80vh",
                margin: "auto",
                borderRadius: "12px"
            }
        }}
        />
    </div>
  );
};