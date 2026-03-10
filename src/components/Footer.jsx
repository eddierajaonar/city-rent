import { Clock } from "lucide-react";

const Footer = () => {
  const openingHour = 9;
  const closingHour = 17;

  const now = new Date();
  const currentHour = now.getHours();
  const currentDay = now.getDay();

  const isWeekday = currentDay >= 1 && currentDay <= 5;
  const isOpen =
    isWeekday && currentHour >= openingHour && currentHour < closingHour;

  const agencyOpen = (
    <>
      <div className="flex justify-center items-center">
        <Clock className="mr-2 text-mygreen" />
        <span className="font-bold text-mygreen">Nous somme ouvert!</span>
      </div>

      <div className="mt-2">
        Appelez nous au: <strong>(0033)1 75 06 06 06</strong>
      </div>
    </>
  );

  const agencyClosed = (
    <>
      <div className="flex justify-center items-center">
        <Clock className="mr-2 text-mygreen" />
        <span className="font-bold text-red-500">Nous somme fermés.</span>
      </div>

      <div className="mt-2">
        Heure d'ouverture: Lundi à vendredi: de {openingHour}h à {closingHour}h.
      </div>
    </>
  );

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-10 bg-noir text-white text-base text-center p-2.5">
      {isOpen ? agencyOpen : agencyClosed}
    </footer>
  );
};

export default Footer;
