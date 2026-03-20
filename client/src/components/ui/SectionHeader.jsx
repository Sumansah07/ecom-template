import React from "react";
import { Link } from "react-router-dom";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

const SectionHeader = ({ title, viewAllLink, onNext, onPrev, showArrows = true }) => {
    return (
        <div className="flex flex-col items-center justify-center mb-8 relative">
            <div className="flex items-center gap-8 md:gap-12 relative">
                {/* Left Arrow */}
                {showArrows && (
                    <button
                        onClick={onPrev}
                        className="text-[#b56f5a] hover:text-[#9a5d4b] transition-colors duration-300"
                        aria-label="Previous"
                    >
                        <HiChevronLeft size={36} strokeWidth={1} />
                    </button>
                )}

                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                    {title}
                </h2>

                {/* Right Arrow */}
                {showArrows && (
                    <button
                        onClick={onNext}
                        className="text-[#b56f5a] hover:text-[#9a5d4b] transition-colors duration-300"
                        aria-label="Next"
                    >
                        <HiChevronRight size={36} strokeWidth={1} />
                    </button>
                )}
            </div>

            {/* View All Link */}
            <div className="mt-4">
                <Link
                    to={viewAllLink}
                    className="text-[#b56f5a] hover:text-[#9a5d4b] text-sm md:text-base font-semibold tracking-widest uppercase border-b-2 border-[#b56f5a] pb-1 transition-all duration-300"
                >
                    View All
                </Link>
            </div>
        </div>
    );
};

export default SectionHeader;
