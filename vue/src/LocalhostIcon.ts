import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps } from './iconProps';

export const LocalhostIcon = defineComponent({
  name: 'LocalhostIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '8', y: '9', width: '31', height: '30', rx: '4', fill: '#264653' }));
      children.push(h('path', { d: 'M14 25L24 16L34 25V34H14Z', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('rect', { x: '21', y: '27', width: '7', height: '7', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '14', cy: '14', r: '2', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('circle', { cx: '20', cy: '14', r: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default LocalhostIcon;
