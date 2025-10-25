import StageModal from "./StageModalComponent";



export default function Section2() {
    return (
        <section className="relative py-16 px-4">
            <div className="container mx-auto flex items-end justify-center gap-8">

                {/* First div with two cards */}
                <div className="flex flex-col gap-8 h-[43rem] justify-between">
                    {/* Card 1 - معسكر أيديافون */}
                    <div
                        // onClick={() => StageModal(true , false , "معسكر أيديافون" )}
                        className="bg-gradient-to-br from-[#6AC7BD] to-[#3C7873] rounded-3xl p-5 w-80 h-48 flex flex-col items-end justify-start gap-4 text-white shadow-lg">
                        <div
                            className=" top-4 left-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-teal-600 font-bold">
                            2
                        </div>
                        <h3 className="text-2xl font-semibold mb-2">معسكر أيديافون</h3>
                        <p className="text-lg">المرحلة الثانية</p>
                    </div>

                    {/* Card 2 - مسابقة افضل فكرة ابتكارية */}
                    <div
                        className="bg-gradient-to-br from-[#6AC7BD] to-[#3C7873] rounded-3xl p-5 w-80 h-48 flex flex-col items-end justify-start gap-4 text-white shadow-lg">
                        <div
                            className="top-4 left-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-teal-600 font-bold">
                            4
                        </div>
                        <h3 className="text-2xl font-semibold mb-2 text-right">مسابقة افضل فكرة ابتكارية</h3>
                        <p className="text-lg">المرحلة الرابعة</p>
                    </div>
                </div>

                {/* Vertical HR line */}
                <div
                    className="h-[900px] w-1 bg-gradient-to-b from-[#6AC7BD] to-[#3C7873] rounded-full"></div>

                {/* Second div with two cards */}
                <div className="flex flex-col gap-64 pb-64">
                    {/* Card 3 - الورشة التدريبية */}
                    <div
                        className="bg-gradient-to-br from-[#6AC7BD] to-[#3C7873] rounded-3xl p-5 w-80 h-48 flex flex-col items-end justify-start gap-4 text-white shadow-lg">
                        <div
                            className="top-4 left-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-teal-600 font-bold">
                            1
                        </div>
                        <h3 className="text-2xl font-semibold mb-2">الورشة التدريبية (عن بعد)</h3>
                        <p className="text-lg">المرحلة الأولى</p>
                    </div>

                    {/* Card 4 - إعداد النماذج الأولية */}
                    <div
                        className="bg-gradient-to-br from-[#6AC7BD] to-[#3C7873] rounded-3xl p-5 w-80 h-48 flex flex-col items-end justify-start gap-4 text-white shadow-lg">
                        <div
                            className=" top-4 left-4 bg-white rounded-full w-10 h-10 flex items-center justify-center text-teal-600 font-bold">
                            3
                        </div>
                        <h3 className="text-2xl font-semibold mb-2">إعداد النماذج الأولية</h3>
                        <p className="text-lg">المرحلة الثالثة</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
