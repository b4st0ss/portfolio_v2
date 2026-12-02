import {signaturePaths} from "../constants/signaturePaths.js";

export default function Signature({ className = "h-7 md:h-8 w-auto text-black" }) {
    return (
        <svg viewBox="0 0 69 13" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            {signaturePaths.map((d, index) => (
                <path
                    key={index}
                    d={d}
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="0.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            ))}
        </svg>
    );
}