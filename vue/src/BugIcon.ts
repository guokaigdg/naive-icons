import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BugIcon = defineComponent({
  name: 'BugIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M17 14L12 7M31 14L36 7M7 18L13 23M6 30H13M41 30H35M41 18L35 23', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '24', cy: '15', r: '8', fill: '#264653' }));
      children.push(h('ellipse', { cx: '24', cy: '29', rx: '12', ry: '11', fill: '#588157' }));
      children.push(h('path', { d: 'M24 18V40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('circle', { cx: '18', cy: '28', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '30', cy: '28', r: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default BugIcon;
