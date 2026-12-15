import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);
const ease = CustomEase.create('editorial', '0.2,0,0,1');

export function useDrawerMotion(drawerRef, open) {
  const updateRef = useRef(null);
  const openRef = useRef(open);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      {
        reduce: '(prefers-reduced-motion: reduce)',
        animate: '(prefers-reduced-motion: no-preference)',
      },
      (context) => {
        context.add('update', (value) => {
          if (context.conditions.reduce) {
            gsap.set(drawerRef.current, {
              autoAlpha: value ? 1 : 0,
              y: 0,
              overwrite: true,
            });
            return;
          }
          gsap.to(drawerRef.current, {
            autoAlpha: value ? 1 : 0,
            y: value ? 0 : -8,
            duration: 0.22,
            ease,
            overwrite: true,
          });
        });
        updateRef.current = context.update;
        context.update(openRef.current);
        return () => {
          updateRef.current = null;
        };
      },
      drawerRef,
    );
    return () => media.revert();
  }, [drawerRef]);

  useLayoutEffect(() => {
    openRef.current = open;
    updateRef.current?.(open);
  }, [open]);
}

export function useNavLinkMotion(navRef, route) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      '(prefers-reduced-motion: no-preference)',
      (context) => {
        const cleanups = [];
        navRef.current.querySelectorAll('[data-nav-link]').forEach((link) => {
          const rule = link.querySelector('.nav-rule');
          const active = link.getAttribute('aria-current') === 'page';
          gsap.set(rule, { scaleX: active ? 1 : 0 });
          const enter = () =>
            context.add(() => {
              gsap.to(rule, {
                scaleX: 1,
                duration: 0.22,
                ease,
                overwrite: true,
              });
            });
          const leave = () =>
            context.add(() => {
              gsap.to(rule, {
                scaleX: active ? 1 : 0,
                duration: 0.22,
                ease,
                overwrite: true,
              });
            });
          for (const name of ['pointerenter', 'focusin'])
            link.addEventListener(name, enter);
          for (const name of ['pointerleave', 'focusout'])
            link.addEventListener(name, leave);
          cleanups.push(() => {
            for (const name of ['pointerenter', 'focusin'])
              link.removeEventListener(name, enter);
            for (const name of ['pointerleave', 'focusout'])
              link.removeEventListener(name, leave);
          });
        });
        return () => cleanups.forEach((cleanup) => cleanup());
      },
      navRef,
    );
    return () => media.revert();
  }, [navRef, route]);
}
