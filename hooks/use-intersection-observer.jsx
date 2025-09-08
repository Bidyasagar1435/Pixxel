"use client";

import  { useEffect, useRef, useState } from "react";

const useInterfaceObserver = (threshold = 0.1) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entery]) => setIsVisible(entery.isIntersecting),
      { threshold }
    );
    if(ref.current) observer.observe(ref.current);
    return () => observer.disconnect()
  }, [threshold]);

  return [ref, isVisible]
};

export default useInterfaceObserver;
