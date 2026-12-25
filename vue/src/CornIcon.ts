import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const CornIcon = defineComponent({
  name: 'CornIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(
        h('g', { transform: 'rotate(-14 24 24)' }, [
          h('path', { d: 'M13 30C13 14 16 5 24 5C33 5 35 18 35 30Q35 40 24 41Q13 40 13 30Z', fill: '#E9C46A' }),
          h('rect', { x: '19', y: '10', width: '4', height: '5', rx: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('rect', { x: '25', y: '10', width: '4', height: '5', rx: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('rect', { x: '18', y: '17', width: '4', height: '5', rx: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('rect', { x: '25', y: '17', width: '4', height: '5', rx: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('rect', { x: '21', y: '23.5', width: '4', height: '4', rx: '2', fill: '#FAEDCD', stroke: 'none' }),
          h('path', { d: 'M26 41Q9 42 10 18Q17 21 21 30Q29 22 39 18Q38 38 26 41Z', fill: '#588157' }),
          h('path', { d: 'M21 30Q24 35 24 40', fill: 'none', 'stroke-width': sw(2.5) }),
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

export default CornIcon;
