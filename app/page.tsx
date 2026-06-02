import Image from "next/image";

export default function Home() {
  return (
   
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-4">Welcome to Student Project Hub</h1>
      <p className="text-lg text-gray-600 mb-8">
        A platform for students to share and discover projects.
      </p>
      <Image
        src="/images/hero.png"
        alt="Student Project Hub"
        width={600}
        height={400}
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
