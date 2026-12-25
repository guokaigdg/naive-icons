import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CloudLightningIcon = defineComponent({
  name: 'CloudLightningIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M14 29C3 29 3 15 13 15C15 4 31 3 34 15C44 14 46 29 35 29Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M23 21H33L27 29H34L18 42L21 33H14Z', fill: '#E9C46A', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M19 14Q20 11 24 11', fill: 'none', stroke: '#FFFFFF', 'stroke-width': sw(3) }));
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

export default CloudLightningIcon;
