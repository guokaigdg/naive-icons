import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const EggplantIcon = defineComponent({
  name: 'EggplantIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M29 11C36 7 41 13 38 22C34 33 22 45 11 39C5 36 5 25 14 23Q25 21 29 11Z', fill: '#264653' }));
      children.push(h('path', { d: 'M23 13Q27 8 33 10L37 5L40 7L37 12Q42 14 41 22L34 18L30 23L29 16Z', fill: '#588157', 'stroke-width': sw(2.6) }));
      children.push(h('path', { d: 'M12 32Q12 28 18 27', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.8) }));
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

export default EggplantIcon;
