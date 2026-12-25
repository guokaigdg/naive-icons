import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SchoolIcon = defineComponent({
  name: 'SchoolIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M7 23H15V17L24 10L33 17V23H41V40H7Z', fill: '#E9C46A' }));
      children.push(h('circle', { cx: '24', cy: '22', r: '9', fill: '#E76F51' }));
      children.push(h('path', { d: 'M24 17V22H28M24 9V6H31', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '19', y: '30', width: '10', height: '11', rx: '1', fill: '#264653', stroke: 'none' }));
      children.push(h('circle', { cx: '12', cy: '30', r: '2', fill: '#2A2A2A', stroke: 'none' }));
      children.push(h('circle', { cx: '36', cy: '30', r: '2', fill: '#2A2A2A', stroke: 'none' }));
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

export default SchoolIcon;
