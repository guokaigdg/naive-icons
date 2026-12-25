import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const KiteIcon = defineComponent({
  name: 'KiteIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M18 30C25 41 13 34 6 41', fill: 'none', stroke: '#264653', 'stroke-width': sw(2.8) }));
      children.push(h('path', { d: 'M31 5L41 23L18 31L11 12Z', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('path', { d: 'M31 5L41 23L25 17ZM11 12L25 17L18 31Z', fill: '#E76F51', stroke: 'none' }));
      children.push(h('path', { d: 'M31 5L25 17L11 12Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('path', { d: 'M31 5L41 23L18 31L11 12Z', fill: 'none' }));
      children.push(h('path', { d: 'M31 6L18 31M12 12L40 23', fill: 'none', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M13 37Q10 36 9 32L14.5 33L13 37Q17 38 17 42L10 43Z', fill: '#2A9D8F', stroke: 'none' }));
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

export default KiteIcon;
