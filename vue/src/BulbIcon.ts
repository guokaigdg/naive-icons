import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BulbIcon = defineComponent({
  name: 'BulbIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 30H31V36Q31 42 24 42Q17 42 17 36Z', fill: '#264653' }));
      children.push(h('path', { d: 'M17 32C17 26 10 26 10 18C10 1 38 1 38 18C38 26 31 27 31 32Z', fill: '#E9C46A' }));
      children.push(h('path', { d: 'M24 31V24L18 19M24 24L30 19', fill: 'none', 'stroke-width': sw(2.8) }));
      children.push(h('path', { d: 'M16 15Q17 12 20 11', fill: 'none', stroke: '#FFFFFF', 'stroke-width': sw(3) }));
      children.push(h('path', { d: 'M20 36H28', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2) }));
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

export default BulbIcon;
