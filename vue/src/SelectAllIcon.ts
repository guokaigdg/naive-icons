import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const SelectAllIcon = defineComponent({
  name: 'SelectAllIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M6 15V6H15M33 6H42V15M6 33V42H15M33 42H42V33', fill: 'none', stroke: '#264653', 'stroke-width': sw(4) }));
      children.push(h('rect', { x: '13', y: '13', width: '9', height: '9', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '26', y: '13', width: '9', height: '9', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '13', y: '26', width: '9', height: '9', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '26', y: '26', width: '9', height: '9', rx: '2', fill: '#2A9D8F', stroke: 'none' }));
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

export default SelectAllIcon;
