"use client";

interface StageModalProps {
    onClose: () => void;
    stageName: string;
    stageDescription: string;
    targetAudience: string;
}


export default function StageModal({
                                       onClose,
                                       stageName,
                                       stageDescription,
                                       targetAudience,
                                   }: StageModalProps) {
    const isOpen: boolean = true;

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop with blur */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-3xl p-8 w-[90%] max-w-2xl shadow-2xl z-10">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full transition-colors"
                >
                    ✕
                </button>

                {/* Content */}
                <div className="space-y-6 text-right" dir="rtl">
                    <div>
                        <h3 className="text-2xl font-bold text-teal-600 mb-2">
                            الاسم للمرحلة:
                        </h3>
                        <p className="text-xl text-gray-800">{stageName}</p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-teal-600 mb-2">
                            نبذة عن المرحلة:
                        </h3>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            {stageDescription}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-teal-600 mb-2">
                            الفئة المستهدفة:
                        </h3>
                        <p className="text-lg text-gray-700">{targetAudience}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
