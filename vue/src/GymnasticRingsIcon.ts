import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const GymnasticRingsIcon = defineComponent({
  name: 'GymnasticRingsIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M8 7H40M13 7V21M35 7V21', fill: 'none', stroke: '#264653', 'stroke-width': sw(3.5) }));
      children.push(h('circle', { cx: '13.5', cy: '30', r: '7.7', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4.5) }));
      children.push(h('circle', { cx: '34.5', cy: '30', r: '7.7', fill: 'none', stroke: '#8B5E3C', 'stroke-width': sw(4.5) }));
      children.push(h('path', { d: 'M13 18V22M35 18V22', fill: 'none', stroke: '#E9C46A', 'stroke-width': sw(4) }));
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

export default GymnasticRingsIcon;
