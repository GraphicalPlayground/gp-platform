// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useReducedMotion } from '@gp/ui/hooks';
import { useTranslations } from 'next-intl';
import { AppRoutes } from '@/config/app-routes';
import { HeroFloatingShapes } from '@/components/home/hero/hero-floating-shapes';
import { HomeResources } from '@/components/home/hero/home-resources';
import { useDitherBackground } from '@/components/home/webgl/use-dither-background';
import styles from './home.module.css';

function useCyclingWelcomeText(welcomePhrases: readonly string[]): string {
  const prefersReducedMotion = useReducedMotion();
  const firstPhrase = welcomePhrases[0] ?? '';
  const [displayed, setDisplayed] = useState<string>(firstPhrase);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let phraseIndex = 0;
    let charCount = firstPhrase.length;
    let phase: 'holding' | 'deleting' | 'typing' = 'holding';
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      if (phase === 'holding') {
        timeoutId = setTimeout(() => {
          phase = 'deleting';
          schedule();
        }, 2100);

        return;
      }

      if (phase === 'deleting') {
        if (charCount > 0) {
          charCount -= 1;
          setDisplayed((welcomePhrases[phraseIndex] ?? firstPhrase).slice(0, charCount));
          timeoutId = setTimeout(schedule, 28);
        } else {
          phraseIndex = (phraseIndex + 1) % welcomePhrases.length;
          phase = 'typing';
          timeoutId = setTimeout(schedule, 160);
        }

        return;
      }

      const target = welcomePhrases[phraseIndex] ?? firstPhrase;

      if (charCount < target.length) {
        charCount += 1;
        setDisplayed(target.slice(0, charCount));
        timeoutId = setTimeout(schedule, 42);
      } else {
        phase = 'holding';
        schedule();
      }
    };

    schedule();

    return () => {
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, [firstPhrase, prefersReducedMotion, welcomePhrases]);

  return prefersReducedMotion ? firstPhrase : displayed || '\u00A0';
}

export default function HomePage() {
  const t = useTranslations('Home');
  const welcomePhrases = useMemo(
    () => [t('welcomePhrase'), t('technicalLessonsPhrase'), t('skillsPhrase'), t('journeyPhrase')],
    [t]
  );
  const welcomeText = useCyclingWelcomeText(welcomePhrases);
  const { containerRef: heroRef, DitherBackground } = useDitherBackground({
    dotOpacity: 0.78,
    interactiveCursor: false,
    maskMode: 'top-fade',
    palette: 'purple-pink',
    transparentBackground: true,
    type: 'wave'
  });

  return (
    <>
      <section ref={heroRef} aria-labelledby='welcome-title' className={styles['welcomeHero']}>
        <HeroFloatingShapes />
        <div className={styles['heroContent']}>
          <p aria-label={welcomeText} className={styles['eyebrow']}>
            <span aria-hidden='true'>{welcomeText}</span>
            <span aria-hidden='true' className={styles['cursor']} />
          </p>
          <h1 className={styles['title']} id='welcome-title'>
            {t('titlePrefix')} <span>{t('brand')}</span>
          </h1>
          <p className={styles['description']}>{t('description')}</p>
          <div className={styles['actions']}>
            <Link className={styles['primaryAction']} href={AppRoutes.technicalLessons}>
              {t('technicalLessonsCta')}
            </Link>
            <Link className={styles['secondaryAction']} href={AppRoutes.dashboard}>
              {t('dashboardCta')}
            </Link>
          </div>
        </div>
        <DitherBackground />
      </section>
      <HomeResources />
    </>
  );
}
