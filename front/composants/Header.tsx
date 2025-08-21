import logo from "../src/assets/logo.png";

export default function Header() {

  return (
    <header className= "bg-white text-bleu px-6 py-3 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Logo" className="w-[80px] h-auto" />
      </div>

     
      
    </header>
  );
}
