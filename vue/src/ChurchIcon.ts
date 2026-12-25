import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const ChurchIcon = defineComponent({
  name: 'ChurchIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 22H42V41H6Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M6 22L12 10L18 22M30 22L36 10L42 22Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M16 41V22L24 14L32 22V41Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M24 5V15M20 9H28', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M20 40V34Q24 28 28 34V40Z', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '12', cy: '29', r: '2.2', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '29', r: '2.2', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '24', cy: '23', r: '3', fill: '#2A9D8F', stroke: 'none' }));
      const labelled = Boolean(props.title || attrs['aria-label'] || attrs['aria-labelledby'] || attrs.role);
      return h(
        'svg',
        {
          viewBox: '0 0 48 48',
          xmlns: 'http://www.w3.org/2000/svg',
          fill: 'none',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          role: props.title ? 'img' : undefined,
          'aria-hidden': labelled ? undefined : true,
          ...normalizeIconProps({ ...props, ...attrs }),
        },
        children,
      );
    };
  },
});

export default ChurchIcon;
