import { House, Phone, AtSign } from "lucide-react";

const Header = () => {
  const data = {
    title: "City Rent",
    phone: "(0033)1 75 06 06 06",
    mail: "contact@locationsaisonnieretest.com",
  };
  return (
    <header className="sticky top-0 z-10">
      <div className="flex flex-col navbar bg-neutral text-neutral-content justify-between md:flex-row items-center">
        <div className="flex items-center gap-2">
          <House className="text-mygreen font-extrabold text-3xl" />
          <span className="lobster-two-bold-italic text-mygreen text-2xl">
            {data.title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="text-mygreen font-extrabold text-3xl" />
          <span className="font-bold">{data.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <AtSign className="text-mygreen font-extrabold text-3xl" />
          <span className="font-bold">{data.mail}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
