import React, { useRef, useEffect, useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface Props {
    children: React.ReactNode;
    scrollAmount?: {mobile?: number, desktop?:number};
}

export function ArrowCarousel({ children, scrollAmount }: Props) {

    const getScrollAmount = () => {
        const isDesktop = window.matchMedia('(min-width: 768px)').matches;
        const { mobile = 200, desktop = 400 } = scrollAmount || {};
        return isDesktop ? desktop : mobile;
    }

    const scrollRef = useRef<HTMLDivElement>(null);
    const [leftArrow, setLeftArrow] = useState(false);
    const [rightArrow, setRightArrow] = useState(true);

    const viewArrow = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setLeftArrow(scrollLeft > 5);
            setRightArrow(scrollLeft + clientWidth < scrollWidth - 5);
        }
    }

    const handleScroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const move = direction === 'left' ? -getScrollAmount() : getScrollAmount();
            scrollRef.current.scrollBy({
                left: move,
                behavior: "smooth",
            })
            setTimeout(viewArrow, 500);
        }
    }

    useEffect(() => {
        viewArrow();
        window.addEventListener('resize', viewArrow);
        return () => window.addEventListener('resize', viewArrow);
    }, [children])

    return (
        <div className="relative w-full group pb-4 md:py-4">
            {leftArrow && (
                <button
                    onClick={() => handleScroll('left')}
                    className="absolute -left-4 -bottom-4 z-30 cursor-pointer bg-orange-900 text-white/85 p-2 rounded-full shadow-2xl hover:bg-orange-900/75 transition-all active:scale-95"
                >
                    <ArrowLeft size={24} />
                </button>
            )}
            {rightArrow && (
                <button
                    onClick={() => handleScroll('right')}
                    className="absolute -right-4 -bottom-4 z-30 cursor-pointer bg-orange-900 text-white/85 p-2 rounded-full shadow-2xl hover:bg-orange-900/75 transition-all active:scale-95"
                >
                    <ArrowRight size={24} />
                </button>
            )}

            <div className={`absolute -left-2 h-full w-18 bg-linear-to-r from-[#E8D5CF] to-transparent blur-xs z-10 pointer-events-none transition-opacity ${leftArrow ? 'opacity-100' : 'opacity-0'}`} />
            <div className={`absolute -right-2 h-full w-18 bg-linear-to-l from-[#E8D5CF] to-transparent blur-xs z-10 pointer-events-none transition-opacity ${rightArrow ? 'opacity-100' : 'opacity-0'}`} />
            
            <div ref={scrollRef} className="flex flex-nowrap gap-4 overflow-hidden py-4">
                {children}
            </div>
        </div>
    )
}