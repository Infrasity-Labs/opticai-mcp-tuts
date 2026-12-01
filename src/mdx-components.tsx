import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Card as BaseCard, Cards, type CardProps } from 'fumadocs-ui/components/card';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { icons } from 'lucide-react';
import type { MDXComponents } from 'mdx/types';
import { createElement, type ReactNode } from 'react';
import { Ask, Chat, Reply } from '@/components/chat';
import { Related } from '@/components/related';
import { Stats } from '@/components/stats';
import { ToolChip } from '@/components/tool-chip';
import { TryAsking } from '@/components/try-asking';

function Card({ icon, ...props }: Omit<CardProps, 'icon'> & { icon?: ReactNode | string }) {
  const resolved =
    typeof icon === 'string' && icon in icons
      ? createElement(icons[icon as keyof typeof icons])
      : (icon as ReactNode);
  return <BaseCard icon={resolved} {...props} />;
}

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Card,
    Cards,
    Steps,
    Step,
    Tabs,
    Tab,
    Accordions,
    Accordion,
    Chat,
    Ask,
    Reply,
    Stats,
    TryAsking,
    Related,
    Tool: ToolChip,
    ...components,
  };
}
