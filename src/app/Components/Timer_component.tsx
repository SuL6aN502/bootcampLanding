'use client';

import {useEffect, useState} from 'react';
import Image from "next/image";
import bg_sect1 from "../../../public/bg_sect1.svg";

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

interface TimerProps {
    targetDate: string;
}

export default function Timer({targetDate}: TimerProps) {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const target = new Date(targetDate).getTime();

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const difference = target - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((difference % (1000 * 60)) / 1000)
                });
            } else {
                setTimeLeft({days: 0, hours: 0, minutes: 0, seconds: 0});
                clearInterval(timer);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    return (
        <>
            <div className="relative flex flex-col items-center justify-center space-y-6">
                <Image
                    src={bg_sect1}
                    alt="bg descrip"
                    className={"absolute sm:h-screen  -left-24"}
                />
                <div className=" z-10 grid grid-cols-4 gap-6 text-center">


                    {/* Days */}
                    <div className="flex flex-col items-center ">
                        <div className="rounded-lg p-8 shadow-lg shadow-[#6AC7BD] min-w-[160px]">
                            <span
                                className="text-7xl font-bold bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">{timeLeft.days}</span>
                        </div>
                        <span
                            className="mt-2 text-lg font-medium bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">أيام</span>
                    </div>

                    {/* Hours */}
                    <div className="flex flex-col items-center">
                        <div className="rounded-lg p-8 shadow-lg shadow-[#6AC7BD] min-w-[160px]">
                            <span
                                className="text-7xl font-bold bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">{timeLeft.hours}</span>
                        </div>
                        <span
                            className="mt-2 text-lg font-medium bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">ساعات</span>
                    </div>

                    {/* Minutes */}
                    <div className="flex flex-col items-center">
                        <div className="rounded-lg p-8 shadow-lg shadow-[#6AC7BD] min-w-[160px]">

                            <span
                                className="text-7xl font-bold bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">{timeLeft.minutes}</span>
                        </div>
                        <span
                            className="mt-2 text-lg font-medium bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">دقائق</span>
                    </div>

                    {/* Seconds */}
                    <div className="flex flex-col items-center">
                        <div className="rounded-lg p-8 shadow-lg shadow-[#6AC7BD] min-w-[160px]">
                            <span
                                className="text-7xl font-bold bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">{timeLeft.seconds}</span>
                        </div>
                        <span
                            className="mt-2 text-lg font-medium bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent">ثواني</span>
                    </div>

                </div>
            </div>

        </>
    );
}
