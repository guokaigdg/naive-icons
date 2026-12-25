import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const BookshelfIcon = defineComponent({
  name: 'BookshelfIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('rect', { x: '7', y: '7', width: '33', height: '35', rx: '2', fill: '#8B5E3C' }));
      children.push(h('path', { d: 'M8 25H40', fill: 'none', 'stroke-width': sw(3) }));
      children.push(h('rect', { x: '11', y: '14', width: '11', height: '9', rx: '1', fill: '#FAEDCD', stroke: 'none' }));
      children.push(h('rect', { x: '25', y: '10', width: '9', height: '13', rx: '1', fill: '#E9C46A', stroke: 'none' }));
      children.push(h('rect', { x: '11', y: '26', width: '5', height: '12', rx: '1', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('rect', { x: '19', y: '27', width: '11', height: '11', rx: '1', fill: '#F4A6A4', stroke: 'none' }));
      children.push(h('rect', { x: '31', y: '27', width: '6', height: '11', rx: '1', fill: '#FAEDCD', stroke: 'none' }));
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

export default BookshelfIcon;
