import Moon from "../images/moon.svg";
import sun from "../images/sun.svg";
function Header({ theme, setTheme, name, myName }) {
  return (
    <div className="shadow-lg">
      <div className="max-w-[1140px] mx-auto flex justify-between items-center py-5 px-4">
        <div className="text-xl font-bold ">Logo</div>
        <div
          onClick={() =>
            setTheme((prev) => (prev === "light" ? "dark" : "light"))
          }
          className="cursor-pointer "
        >
          {theme === "light" ? (
            <img className="w-7 h-7" src={Moon} alt="" />
          ) : (
            <img className="w-7 h-7" src={sun} alt="" />
          )}
          <h2>{myName}</h2>
          <button onClick={name}>Change to Md Arman</button>
        </div>
      </div>
    </div>
  );
}
export default Header;
