import logo from "../../../public/logo.svg";
import Image from 'next/image'

export default function Header() {
    return (
        <header className="flex items-center justify-between w-full px-[100px] h-[100px]"
                style={{
                    background: 'linear-gradient(to bottom, #6AC7BD 1%, transparent)'
                }}>
            {/* Logo Section */}
            <Image
                src={logo}
                alt="Landscape picture"
                width={70}
                height={70}
            /> {/* Navigation */}
            <nav
                className="w-[40%] rounded-full text-white py-3 px-10 shadow-2xl"
                style={{
                    background: 'linear-gradient(to right, #6AC7BD, #3C7873)'
                }}
            >
                <ul className="flex justify-between flex-row-reverse items-center list-none">
                    <li>
                        <a href="#home" className="no-underline hover:opacity-80 transition-opacity">
                            الرئيسية
                        </a>
                    </li>
                    <li>
                        <a href="#timeline" className="no-underline hover:opacity-80 transition-opacity">
                            التسلسل الزمني
                        </a>
                    </li>
                    <li>
                        <a href="#prizes" className="no-underline hover:opacity-80 transition-opacity">
                            الجوائز المالية
                        </a>
                    </li>
                    <li>
                        <a href="#terms" className="no-underline hover:opacity-80 transition-opacity">
                            الشروط
                        </a>
                    </li>
                    <li>
                        <a href="#faq" className="no-underline hover:opacity-80 transition-opacity">
                            الأسئلة الشائعة
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    );
}