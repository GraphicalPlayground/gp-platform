// Copyright (c) - Graphical Playground. All rights reserved.
// For more information, see https://graphical-playground/legal
// mailto:support AT graphical-playground DOT com

import React from 'react';
import styles from './slider.module.css';

export interface SliderItem {
  id: string;
  content: React.ReactNode;
}

export interface SliderProps {
  label: string;
  items: readonly SliderItem[];
}

export const Slider: React.FC<SliderProps> = ({ label, items }) => (
  <div aria-label={label} className={styles['slider']} role='list' tabIndex={0}>
    {items.map(({ content, id }) => (
      <div key={id} className={styles['slide']} role='listitem'>
        {content}
      </div>
    ))}
  </div>
);
