'use client';
import Image from 'next/image';

export default function Fixed() {
return (
    <main className="w-full">
        {/* のれん */}
        <div className="w-full">
            <Image
                src="/images/noren3.png"
                alt="のれん"
                width={1029}    
                height={224}
                quality={95}
                className="w-full object-cover"
            />
        </div>
    </main>
);
}