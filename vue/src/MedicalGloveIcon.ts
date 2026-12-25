import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MedicalGloveIcon = defineComponent({
  name: 'MedicalGloveIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(32 24 24)' }, [
          h('path', { d: 'M14 33Q11 30 6 21Q4 15 11 17L15 21V9C15 5 21 5 21 9V17V6C21 2 27 2 27 6V17V10C27 5 33 5 33 10V19V15C33 10 39 10 39 15Q40 28 34 34V36H14Z', fill: '#2A9D8F' }),
          h('rect', { x: '13', y: '32', width: '22', height: '7', rx: '3', fill: '#264653' }),
          h('path', { d: 'M19 35.5H28', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(2.6) }),
        ]),
      );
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

export default MedicalGloveIcon;
