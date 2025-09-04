"use client";

import { useEffect, useRef, useCallback } from 'react';

export const useCursorSpin = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const spinningIconRef = useRef<HTMLDivElement>(null);
  const isMoving = useRef(false);
  const animationFrameRef = useRef<number>();

  // Smooth cursor movement with requestAnimationFrame
  const updateCursorPosition = useCallback((x: number, y: number) => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    animationFrameRef.current = requestAnimationFrame(() => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${x - 16}px`;
        cursorRef.current.style.top = `${y - 16}px`;
      }
    });
  }, []);

  // Enhanced click handler with better animation
  const handleClick = useCallback((event: MouseEvent) => {
    // Remove any existing spinning icon
    if (spinningIconRef.current) {
      spinningIconRef.current.remove();
      spinningIconRef.current = null;
    }

    // Create spinning element with enhanced styling
    const spinningElement = document.createElement('div');
    spinningElement.className = 'cursor-spin';
    spinningElement.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 10000;
      width: 40px;
      height: 40px;
      background-image: url('/images/cursor-icon.png');
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
      left: ${event.clientX - 20}px;
      top: ${event.clientY - 20}px;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
    `;
    
    document.body.appendChild(spinningElement);
    spinningIconRef.current = spinningElement;
    
    // Remove after animation completes
    setTimeout(() => {
      if (spinningElement.parentNode) {
        spinningElement.parentNode.removeChild(spinningElement);
        if (spinningIconRef.current === spinningElement) {
          spinningIconRef.current = null;
        }
      }
    }, 1800);
  }, []);

  // Enhanced mouse move handler with throttling
  const handleMouseMove = useCallback((event: MouseEvent) => {
    if (!isMoving.current) {
      isMoving.current = true;
      updateCursorPosition(event.clientX, event.clientY);
      
      // Reset moving flag after a short delay
      setTimeout(() => {
        isMoving.current = false;
      }, 16); // ~60fps throttling
    }
  }, [updateCursorPosition]);

  // Add hover effects for interactive elements
  const handleMouseEnter = useCallback(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = 'scale(1.2)';
      cursorRef.current.style.filter = 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))';
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (cursorRef.current) {
      cursorRef.current.style.transform = 'scale(1)';
      cursorRef.current.style.filter = 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))';
    }
  }, []);

  useEffect(() => {
    // Create enhanced main cursor element
    const cursorElement = document.createElement('div');
    cursorElement.className = 'custom-cursor';
    cursorElement.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9999;
      width: 32px;
      height: 32px;
      background-image: url('/images/cursor-icon.png');
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
      left: 0px;
      top: 0px;
      transition: transform 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                  filter 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
      will-change: transform;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
    `;
    
    document.body.appendChild(cursorElement);
    cursorRef.current = cursorElement;

    // Hide default cursor
    document.body.style.cursor = 'none';

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('click', handleClick);
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, [role="button"], [tabindex]');
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', handleMouseEnter);
      element.addEventListener('mouseleave', handleMouseLeave);
    });

    // Cleanup function
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      document.body.style.cursor = 'auto';
      
      // Remove hover effects
      interactiveElements.forEach(element => {
        element.removeEventListener('mouseenter', handleMouseEnter);
        element.removeEventListener('mouseleave', handleMouseLeave);
      });
      
      // Cleanup elements
      if (cursorElement.parentNode) {
        cursorElement.parentNode.removeChild(cursorElement);
      }
      if (spinningIconRef.current) {
        spinningIconRef.current.remove();
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [handleMouseMove, handleClick, handleMouseEnter, handleMouseLeave]);
};
