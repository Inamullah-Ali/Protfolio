import { LoaderPinwheel } from "lucide-react";
import { useEffect, useState } from "react";

function LoadingExample() {
  const [a, setA] = useState<string>("Ali");
  const [isLoading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setA("Shehzad");
      setLoading(false);
    }, 10000);
  }, []);

  function changevalue() {
    setA("Shehzad");
  }

  function detectChange(event: string) {
    setA(event);
  }

  return (
    <div className="h-28 max-w-7xl mx-auto bg-primary my-20 flex justify-center items-center">
      {isLoading ? (
        <LoaderPinwheel className="size-10 animate-spin text-white" />
      ) : (
        <>
          <input
            type="text"
            value={a}
            className="border-2 border-red-500"
            onChange={(e) => detectChange(e.target.value)}
          />
          <p>{a}</p>
          <p onClick={() => changevalue()}>ahmad</p>
        </>
      )}
    </div>
  );
}

export default LoadingExample;
