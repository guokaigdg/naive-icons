import { defineComponent, h, type VNode } from 'vue';
import { iconPropDefs } from './types';
import { normalizeIconProps, scaledStroke } from './iconProps';

export const MagazineIcon = defineComponent({
  name: 'MagazineIcon',
  inheritAttrs: false,
  props: iconPropDefs,
  setup(props, { attrs }) {
    return () => {
      const sw = scaledStroke(props.strokeWidth);
      const children: VNode[] = [];
      if (props.title) children.push(h('title', null, props.title));
      children.push(h('path', { d: 'M12 7H39V36L34 41H8Z', fill: '#FAEDCD' }));
      children.push(h('path', { d: 'M8 7H35V37H8Z', fill: '#E76F51' }));
      children.push(h('path', { d: 'M14 14H29', fill: 'none', stroke: '#FAEDCD', 'stroke-width': sw(3.6) }));
      children.push(h('rect', { x: '13', y: '20', width: '17', height: '12', rx: '2', fill: '#264653', stroke: 'none' }));
      children.push(h('path', { d: 'M13 30L19 24L24 28L30 23V32H13Z', fill: '#2A9D8F', stroke: 'none' }));
      children.push(h('circle', { cx: '25', cy: '23', r: '2', fill: '#E9C46A', stroke: 'none' }));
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

export default MagazineIcon;
