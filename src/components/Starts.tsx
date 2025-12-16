import { useEffect, useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";
import FormReview from "./FormReview";

function Starts() {
  const [rating, setRating] = useState<number | null>(null);
  const showForm = rating !== null && rating !== 5;
  const reviewLink = "https://4yourgeneralmaintenance.com/";

  // Move any client-only side effects (redirect) into useEffect so SSR won't break.
  useEffect(() => {
    if (rating === 5) {
      if (typeof window !== "undefined") {
        window.location.href = reviewLink;
      }
    }
  }, [rating]);

  // Array de ratings del 5 al 1
  const ratingsArray = [
    { stars: 5, label: "Very satisfied" },
    { stars: 4, label: "" },
    { stars: 3, label: "" },
    { stars: 2, label: "" },
    { stars: 1, label: "Very dissatisfied" },
  ];

  return (
    <>
      {!showForm && (
        <div className="w-full flex flex-col gap-4 ">
          {ratingsArray.map((item, ratingIdx) => (
            <div
              key={ratingIdx}
              className="flex justify-between items-center gap-3 bg-[#ECECEC] shadow-box rounded-[10px] py-3 px-5 cursor-pointer"
              onClick={() => setRating(item.stars)}
            >
              <div className="flex justify-center items-center gap-1">
                {Array.from({ length: item.stars }, (_, starIdx) => (
                  <FaStar
                    key={`${ratingIdx}-${starIdx}`}
                    size={24}
                    className="text-yellow-400"
                  />
                ))}
              </div>
              {item.label && (
                <span className="text-black text-[14px] font-helveltica whitespace-nowrap leading-[150%] font-medium">
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
      {showForm && <FormReview />}
    </>
  );
}

export default Starts;
