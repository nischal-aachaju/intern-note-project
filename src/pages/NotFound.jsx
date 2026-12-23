import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen  w-full flex-col items-center justify-center 	-translate-x-1/10 -translate-y-1/6 px-4 text-center">
      <h1 className="text-8xl font-bold text-gray-800">404</h1>
      <p className="mt-4 text-lg text-gray-600">
        Sorry, the page you're looking for doesn't exist.
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-6 cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-white transition hover:bg-blue-700"
      >
        Return Back
      </button>
    </div>
  );
}