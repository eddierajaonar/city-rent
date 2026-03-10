import { useState, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import PropertyItem from "./PropertyItem";

const PropertyList = ({properties}) => {
  const [filter, setFilter] = useState("tous");
  const [maxPrice, setMaxPrice] = useState(3000);
  const containerRef = useRef(null);

  const filteredProperties = properties.filter((property) => {
    if (filter === "disponible" && !property.available) {
      return false;
    }
    if (filter === "prix" && property.rent > maxPrice) {
      return false;
    }
    return true;
  });

  useGSAP(() => {
    const cards = containerRef.current?.querySelectorAll(".card");
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 50,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out"
        }
      );
    }
  }, { dependencies: [filteredProperties], scope: containerRef });

  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-wrap gap-4 justify-center items-center my-6 bg-base-200 p-4 rounded-lg shadow-lg">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("tous")}
            className={`btn ${filter === "tous" ? "btn-primary" : "btn-outline"}`}>
            Tous ({properties.length})
          </button>
          <button
            onClick={() => setFilter("disponible")}
            className={`btn ${filter === "disponible" ? "btn-primary" : "btn-outline"}`}>
            Disponibles ({properties.filter(p => p.available).length})
          </button>
          <button
            onClick={() => setFilter("prix")}
            className={`btn ${filter === "prix" ? "btn-primary" : "btn-outline"}`}>
            Par prix
          </button>
        </div>

        {filter === "prix" && (
          <div className="flex items-center gap-3">
            <label className="font-semibold">Max: {maxPrice}€</label>
            <input
              type="range"
              min="500"
              max="3000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="range range-primary w-64"
              step="100" />
          </div>
        )}
      </div>

      <div ref={containerRef} className="flex flex-wrap gap-6 justify-center">
        {filteredProperties.map((property) => (
          <PropertyItem key={property.id} {...property} />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center text-xl text-gray-500 my-10">
          Aucune propriété ne correspond à vos critères
        </div>
      )}
    </div>
  )
}

export default PropertyList
