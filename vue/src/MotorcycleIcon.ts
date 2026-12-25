import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MotorcycleIcon = defineComponent({
  name: 'MotorcycleIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('circle', { cx: '13', cy: '33', r: '7', fill: '#264653' }));
      children.push(h('circle', { cx: '35', cy: '33', r: '7', fill: '#264653' }));
      children.push(h('path', { d: 'M13 33L20 19L27 30H22M35 33L32 11H27', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('path', { d: 'M16 22L29 17L33 25L21 29Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M10 19H18', fill: 'none', 'stroke-width': sw(4) }));
      children.push(h('circle', { cx: '13', cy: '33', r: '2', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('circle', { cx: '35', cy: '33', r: '2', fill: '#FAEDCD', stroke: 'none' }));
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

export default MotorcycleIcon;
