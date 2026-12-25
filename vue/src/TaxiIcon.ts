import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const TaxiIcon = defineComponent({
  name: 'TaxiIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M20 11V8H28V11', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M6 23L11 21L16 13H30L36 22Q42 22 42 28V34H6Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M18 16H22V23H14ZM25 16H29L33 23H25Z', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '14', cy: '35', r: '4.5', fill: '#FAEDCD' }));
      children.push(h('circle', { cx: '34', cy: '35', r: '4.5', fill: '#FAEDCD' }));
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

export default TaxiIcon;
