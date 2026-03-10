import { useRef } from "react";
import { Bed, Bath, Home, Calendar } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const PropertyItem = ({image, bedrooms, bathrooms, address, rent, surface, available, date, type}) => {
    const cardRef = useRef(null);

    useGSAP(() => {
        const card = cardRef.current;

        // Animation au hover
        const handleMouseEnter = () => {
            gsap.to(card, {
                scale: 1.05,
                duration: 0.3,
                ease: "power2.out"
            });
        };

        const handleMouseLeave = () => {
            gsap.to(card, {
                scale: 1,
                duration: 0.3,
                ease: "power2.out"
            });
        };

        card.addEventListener("mouseenter", handleMouseEnter);
        card.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            card.removeEventListener("mouseenter", handleMouseEnter);
            card.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, { scope: cardRef });

    return (
        <div ref={cardRef} className="card bg-base-100 w-96 shadow-2xl hover:shadow-primary/50 transition-shadow duration-300">
            <figure className="relative overflow-hidden">
                <img
                    src={image}
                    alt={type}
                    className="w-full h-64 object-cover"/>
                {available && (
                    <div className="ribbon">
                        <span>Disponible</span>
                    </div>
                )}
            </figure>
            <div className="card-body">
                <h2 className="card-title text-lg">
                    {address}
                    <div className="badge badge-secondary">{type}</div>
                </h2>

                <div className="grid grid-cols-2 gap-2 my-3">
                    <div className="flex items-center gap-2">
                        <Bed className="w-5 h-5 text-primary" />
                        <span className="text-sm">{bedrooms} chambres</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Bath className="w-5 h-5 text-primary" />
                        <span className="text-sm">{bathrooms} salles de bain</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Home className="w-5 h-5 text-primary" />
                        <span className="text-sm">{surface} m²</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-primary" />
                        <span className="text-sm">{date}</span>
                    </div>
                </div>

                <div className="divider my-0"></div>

                <div className="card-actions justify-between items-center">
                    <div className="text-2xl font-bold text-primary">
                        {rent}€<span className="text-sm text-gray-500">/mois</span>
                    </div>
                    <button className="btn btn-mygreen shadow-xl">Louer</button>
                </div>
            </div>
        </div>
    )
}

export default PropertyItem
