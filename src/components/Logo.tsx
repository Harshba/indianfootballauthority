import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/ifa-logo.jpg"
        alt="Indian Football Authority"
        width={150}
        height={150}
        className="h-20 w-20 shrink-0 rounded-full object-cover"
      />
    </span>
  );
}
