import Timer from './Timer_component';

export default function Section1() {
  return (
    <section className="w-full sm:px-[100px] sm:h-[40rem] py-16 px-4 flex items-center justify-center relative">

      <div className="w-full mx-auto flex gap-8 justify-between items-center">
        {/* Left Part - Timer */}
        <div className="order-2 lg:order-1">
          <Timer targetDate="2025-12-31T23:59:59" />
        </div>

            {/* Right Part - Program Information */}
            <div className="flex sm:w-1/3 flex-col space-y-6 order-1 lg:order-2">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent text-right">
                برنامج التفكير الابداعي المنظم
              </h1>

              <p className="text-lg bg-gradient-to-r from-[#3C7873] to-[#6AC7BD] bg-clip-text text-transparent leading-relaxed text-right">
                يهدف البرنامج إلى بناء عقلية ابتكارية منظمة تساعد الطلاب على تجاوز النماذج التقليدية في التفكير، وتدريبهم على رؤية المشكلات بطريقة مختلفة، وتحويل القيود إلى محفزات للإبداع. أما المسابقة فتمنح المشاركين فرصة لتطبيق ما تعلموه عمليًا من خلال تطوير أفكارهم وتحويلها إلى نماذج أولية تُعرض في بيئة تنافسية محفزة وممتعة.
              </p>

              <div className="flex justify-end">
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#6AC7BD] text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-[#3C7873] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              التسجيل الان
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
