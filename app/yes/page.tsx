'use client';

import Image from 'next/image';
import Confetti from 'react-confetti';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';


export default function YesPage() {
    const [size, setSize] = useState({ width: 0, height: 0 });
    const router = useRouter();


    useEffect(() => {
        setSize({
            width: window.innerWidth,
            height: window.innerHeight,
        });
    }, []);

    return (
        <main style={styles.container}>
            <Confetti width={size.width} height={size.height} />

            <div style={styles.card}>
                <h1 style={styles.title}>She Said YES 🥰💘</h1>

                <Image
                    src="/us.JPG"
                    alt="Us"
                    width={300}
                    height={300}
                    style={styles.image}
                />

                <p style={styles.text}>
                    You are my favorite person, my safe place,
                    and my forever Valentine ❤️
                </p>
                <button
                    style={styles.replayBtn}
                    onClick={() => router.push('/')}
                >
                    Relive the moment 💕
                </button>

            </div>
        </main>
    );
}

const styles: any = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #fbc2eb, #a6c1ee)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: {
        background: '#fff',
        padding: '40px',
        borderRadius: '20px',
        textAlign: 'center',
        maxWidth: '420px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
    },
    title: {
        color: '#ff2e63',
        fontWeight: 700,
    },

    text: {
        fontSize: '18px',
        marginBottom: '30px',
        color: '#222',
        fontWeight: 500,
        lineHeight: '1.6',
    },


    replayBtn: {
        marginTop: '25px',
        padding: '12px 24px',
        borderRadius: '25px',
        border: 'none',
        background: '#ff4d6d',
        color: '#fff',
        fontSize: '15px',
        cursor: 'pointer',
        boxShadow: '0 8px 18px rgba(255, 77, 109, 0.4)',
    },


    image: { borderRadius: '20px', marginBottom: '20px' },
    //   text: { fontSize: '18px', lineHeight: '1.6' },
};

<style jsx global>{`
  @keyframes float {
    0% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
    100% { transform: translateY(0); }
  }
`}</style>

